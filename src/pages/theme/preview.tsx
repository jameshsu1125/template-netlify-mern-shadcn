import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Toggle } from '@/components/ui/toggle';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { cn } from '@/lib/utils';
import { TThemeParams } from '@/settings/theme';
import { themeToVars } from '@/settings/themeMap';
import {
  AlertTriangleIcon,
  BoldIcon,
  CheckCircle2Icon,
  InfoIcon,
  ItalicIcon,
  UnderlineIcon,
  XCircleIcon,
} from 'lucide-react';
import { CSSProperties, memo, useMemo } from 'react';

const ORDERS = [
  { name: 'Charlie Chapman', status: '已出貨', variant: 'default' },
  { name: 'Howard Hudson', status: '失敗', variant: 'destructive-soft' },
  { name: 'Fiona Fisher', status: '處理中', variant: 'secondary' },
  { name: 'Nick Nelson', status: '完成', variant: 'success' },
] as const;

const TOKENS = [
  { label: 'primary', className: 'bg-primary text-primary-foreground' },
  { label: 'secondary', className: 'bg-secondary text-secondary-foreground' },
  { label: 'tertiary', className: 'bg-tertiary text-tertiary-foreground' },
  { label: 'neutral', className: 'bg-neutral text-neutral-foreground' },
  { label: 'muted', className: 'bg-muted text-muted-foreground' },
  { label: 'accent', className: 'bg-accent text-accent-foreground' },
];

/**
 * 元件預覽。變數用 inline style 套在外框上，所以只影響這個區塊，
 * 編輯中的值不會動到整個後台；按「儲存」後才會套用到全站。
 * 注意：Select、Tooltip 等會 portal 到 body 的元件不會吃到這裡的變數，所以預覽裡不放。
 */
const Preview = memo(({ params }: { params: TThemeParams }) => {
  const style = useMemo(() => themeToVars(params) as CSSProperties, [params]);

  return (
    <div
      className={cn(
        'bg-background text-foreground flex flex-col gap-4 rounded-xl border p-4',
        params.scheme,
      )}
      style={style}
    >
      <div className='grid gap-4 2xl:grid-cols-2'>
        <Card>
          <CardHeader>
            <CardTitle>建立帳號</CardTitle>
            <CardDescription>填入資料後送出，按鈕各種樣式都在這裡。</CardDescription>
          </CardHeader>
          <CardContent className='flex flex-col gap-4'>
            <div className='flex flex-col gap-2'>
              <Label htmlFor='preview-email'>Email</Label>
              <Input id='preview-email' placeholder='name@example.com' />
            </div>
            <div className='flex items-center gap-2'>
              <Checkbox id='preview-terms' defaultChecked />
              <Label htmlFor='preview-terms'>我同意服務條款</Label>
            </div>
            <div className='flex flex-wrap gap-2'>
              <Button>Primary</Button>
              <Button variant='secondary'>Secondary</Button>
              <Button variant='outline'>Outline</Button>
              <Button variant='ghost'>Ghost</Button>
              <Button variant='destructive'>Delete</Button>
              <Button variant='link'>Link</Button>
            </div>
          </CardContent>
          <CardFooter className='text-muted-foreground text-sm'>muted-foreground 文字</CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>本週營收</CardTitle>
            <CardDescription>比上週成長 21%</CardDescription>
          </CardHeader>
          <CardContent className='flex flex-col gap-4'>
            <div className='text-3xl font-bold'>$32,400</div>
            <Progress value={68} />
            <div className='flex flex-wrap gap-2'>
              <Badge>Default</Badge>
              <Badge variant='secondary'>Secondary</Badge>
              <Badge variant='outline'>Outline</Badge>
              <Badge variant='destructive'>Destructive</Badge>
              <Badge variant='success'>Success</Badge>
            </div>
            <Separator />
            <div className='flex flex-wrap items-center gap-2'>
              <ToggleGroup type='multiple' variant='outline' defaultValue={['bold']}>
                <ToggleGroupItem value='bold' aria-label='粗體'>
                  <BoldIcon />
                </ToggleGroupItem>
                <ToggleGroupItem value='italic' aria-label='斜體'>
                  <ItalicIcon />
                </ToggleGroupItem>
                <ToggleGroupItem value='underline' aria-label='底線'>
                  <UnderlineIcon />
                </ToggleGroupItem>
              </ToggleGroup>
              <Toggle defaultPressed aria-label='已按下的 Toggle'>
                Toggle
              </Toggle>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className='grid gap-4 2xl:grid-cols-2'>
        <div className='flex flex-col gap-2'>
          <Alert variant='info'>
            <InfoIcon />
            <AlertTitle>有 9 則新訊息</AlertTitle>
          </Alert>
          <Alert variant='success'>
            <CheckCircle2Icon />
            <AlertTitle>驗證完成</AlertTitle>
          </Alert>
          <Alert variant='warning'>
            <AlertTriangleIcon />
            <AlertTitle>請驗證你的 email</AlertTitle>
          </Alert>
          <Alert variant='destructive'>
            <XCircleIcon />
            <AlertTitle>沒有權限</AlertTitle>
            <AlertDescription>請聯絡管理員。</AlertDescription>
          </Alert>
        </div>

        <Card className='py-0'>
          <Tabs defaultValue='orders' className='p-4'>
            <TabsList>
              <TabsTrigger value='orders'>最近訂單</TabsTrigger>
              <TabsTrigger value='tokens'>色彩</TabsTrigger>
            </TabsList>
            <TabsContent value='orders'>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>客戶</TableHead>
                    <TableHead className='text-right'>狀態</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {ORDERS.map(({ name, status, variant }) => (
                    <TableRow key={name}>
                      <TableCell>{name}</TableCell>
                      <TableCell className='text-right'>
                        <Badge variant={variant}>{status}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TabsContent>
            <TabsContent value='tokens' className='grid grid-cols-2 gap-2'>
              {TOKENS.map(({ label, className }) => (
                <div key={label} className={cn('rounded-md px-3 py-2 text-sm', className)}>
                  {label}
                </div>
              ))}
            </TabsContent>
          </Tabs>
        </Card>
      </div>
    </div>
  );
});
export default Preview;
